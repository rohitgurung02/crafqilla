export default function Footer() {
  return (
    <footer className="bg-white pt-12 pb-6 ">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        
        {/* Newsletter Signup */}
        <div className="flex flex-col  items-center justify-between gap-6">
          
          {/* Left heading */}
          <h3 className="font-bold text-lg text-center  max-w-6xl">
            Sign up for exclusive offers, photo tips, gift ideas, and new products
          </h3>

          {/* Center input */}
          <div className="flex items-center border border-gray-200 rounded-full px-4 py-2 w-full max-w-md">
            {/* Inline SVG instead of Lucide */}
        
<svg width="28" height="19" viewBox="0 0 28 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M24.5322 18.8549H2.67904C1.96872 18.8541 1.28773 18.5715 0.78548 18.0693C0.283232 17.567 0.000745314 16.8859 0 16.1756V2.6793C0.000745314 1.96898 0.283232 1.28796 0.78548 0.785662C1.28773 0.283365 1.96872 0.000813186 2.67904 0H24.5322C25.2425 0.000813186 25.9235 0.283365 26.4258 0.785662C26.928 1.28796 27.2105 1.96898 27.2113 2.6793V16.1756C27.2105 16.8859 26.928 17.567 26.4258 18.0693C25.9235 18.5715 25.2425 18.8541 24.5322 18.8549ZM2.67904 1.024C2.2402 1.02447 1.81947 1.19903 1.50918 1.50936C1.1989 1.8197 1.02441 2.24045 1.024 2.6793V16.1756C1.02441 16.6145 1.1989 17.0352 1.50918 17.3455C1.81947 17.6559 2.2402 17.8304 2.67904 17.8309H24.5322C24.9711 17.8304 25.3918 17.6559 25.7021 17.3455C26.0124 17.0352 26.1869 16.6145 26.1873 16.1756V2.6793C26.1869 2.24045 26.0124 1.8197 25.7021 1.50936C25.3918 1.19903 24.9711 1.02447 24.5322 1.024H2.67904Z" fill="#1A1A1A" fillOpacity="0.5"/>
<path d="M13.6056 12.4406C13.4808 12.4407 13.3603 12.3952 13.2667 12.3126L0.92749 1.42034L1.60512 0.652344L13.6056 11.2466L25.6067 0.653624L26.2843 1.42162L13.9451 12.3139C13.8512 12.3962 13.7305 12.4413 13.6056 12.4406Z" fill="#1A1A1A" fillOpacity="0.5"/>
<path d="M0.64917 17.2471L8.93852 7.80224L9.70856 8.47808L1.41922 17.9229L0.64917 17.2471Z" fill="#1A1A1A" fillOpacity="0.5"/>
<path d="M17.5291 8.46826L18.2991 7.79242L26.5886 17.2374L25.8186 17.9133L17.5291 8.46826Z" fill="#1A1A1A" fillOpacity="0.5"/>
</svg>

            <input
              type="email"
              placeholder="Enter your email"
              className="ml-3 flex-1 outline-none border-none text-gray-700 placeholder-gray-400 text-center"
            />
          </div>

          {/* Right text */}
        
        </div>

          <div className="text-left space-y-2">
            <div className="text-indigo-500 font-semibold text-lg">Craftquila</div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Craftquila Inc. <br />
              123 Agave Way <br />
              Tequilaville, TX 75001 <br />
              USA
            </p>
          </div>

        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          
          {/* Left - Brand Info */}
        

          {/* Center - Links */}
          <div className="flex flex-wrap justify-center gap-3 text-gray-600 text-sm text-center">
            <a href="#">Contact Us</a>
            <span>|</span>
            <a href="#">About Craftquila</a>
            <span>|</span>
            <a href="#">Terms of use</a>
            <span>|</span>
            <a href="#">Privacy policy</a>
            <span>|</span>
            <a href="#">Shipping info</a>
            <span>|</span>
            <a href="#">Track my order</a>
            <span>|</span>
            <a href="#">Returns & Exchanges</a>
          </div>

          {/* Right - Social Icons */}
          <div className="flex justify-center md:justify-end gap-4">
            {["facebook", "instagram", "twitter", "tiktok"].map((icon) => (
              <a
                key={icon}
                href="#"
                className="p-2 rounded-full border border-indigo-200 text-indigo-500 flex items-center justify-center w-10 h-10"
              >
                <img
                  src={`/${icon}.svg`}
                  alt={icon}
                  className="w-5 h-5"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright */}
        <p className="text-center text-gray-500 text-sm mt-6">
          © Craftquila 2025. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
