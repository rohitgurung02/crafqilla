const steps = [
  { 
    title: "Upload image", 
    desc: "Add a photo to personalize your bottle label.", 
    icon: "/icons/upload.gif" // replace with actual gif path
  },
  { 
    title: "Choose bottle", 
    desc: "Pick from our lineup of premium bottle designs.", 
    icon: "/icons/bottle.gif" 
  },
  { 
    title: "Shipped anywhere", 
    desc: "Personalized tequila bottle delivered to your door.", 
    icon: "/icons/shipping.gif" 
  }
];

export default function HowItWorks() {
  return (
    <section className="py-20 px-6 text-center max-w-7xl mx-auto">
      <h2 className="text-4xl md:text-8xl font-bold mb-12">
        How Craftquila works
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, idx) => (
          <div 
            key={idx} 
            className="border border-gray-100 rounded-2xl p-8 bg-white shadow-sm hover:shadow-md transition"
          >
            {/* GIF Icon */}
            <div className="mb-4 flex justify-center">
              <img 
                src={step.icon} 
                alt={step.title} 
                className="w-25 h-25 object-contain"
              />
            </div>

            {/* Title */}
            <h3 className="font-semibold text-xl">{step.title}</h3>

            {/* Description */}
            <p className="text-sm text-gray-600 mt-2">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
