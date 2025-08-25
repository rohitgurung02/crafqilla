"use client";

export default function ChooseYourBottle() {
  return (
    <section className="w-full py-10 md:py-20 overflow-hidden">
      <h2 className="text-3xl md:text-4xl text-center font-bold">
        Choose your bottle style
      </h2>

      {/* Steps - Stack vertically on mobile */}
      <div className="flex flex-col md:flex-row gap-4 md:gap-4 mt-10 justify-center items-center h-[118px] bg-facts">
        {/* Step 1 */}
        <div className="flex items-center">
          <div className="w-12 h-12 md:w-16 md:h-16 hover:bg-indigo-600 hover:text-white rounded-full text-gray-500 border border-gray-500 flex items-center justify-center text-xl md:text-2xl font-bold">
            1
          </div>
          <h3 className="text-lg md:text-xl font-semibold ml-3 text-gray-500">
            Step 1: Choose
          </h3>
        </div>
        
        {/* Connector - Hidden on mobile, shown on desktop */}
        <div className="hidden md:block mx-2">
          <svg width="77" height="2" viewBox="0 0 77 2" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="1" y1="1" x2="76" y2="1.00001" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3"/>
          </svg>
        </div>
        
        {/* Step 2 */}
        <div className="flex items-center mt-4 md:mt-0">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full text-gray-500 hover:bg-indigo-600 hover:text-white border border-gray-500 flex items-center justify-center text-xl md:text-2xl font-bold">
            2
          </div>
          <h3 className="text-lg md:text-xl font-semibold ml-3 text-gray-500">
            Step 2: Upload
          </h3>
        </div>
        
        {/* Connector - Hidden on mobile, shown on desktop */}
        <div className="hidden md:block mx-2">
          <svg width="77" height="2" viewBox="0 0 77 2" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="1" y1="1" x2="76" y2="1.00001" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3"/>
          </svg>
        </div>
        
        {/* Step 3 */}
        <div className="flex items-center mt-4 md:mt-0">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full text-gray-500 hover:bg-indigo-600 hover:text-white border border-gray-500 flex items-center justify-center text-xl md:text-2xl font-bold">
            3
          </div>
          <h3 className="text-lg md:text-xl font-semibold ml-3 text-gray-500">
            Step 3: Order Summary
          </h3>
        </div>
      </div>

      {/* Product Grid - 1 column on mobile, 2 on tablet, 4 on desktop */}
      <div className="w-full mt-12 sm:mt-[80px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-[36px] justify-center">
        {/* Bottle 1 */}
        <div className="max-w-[273px] mx-auto w-full h-auto min-h-[396px] border border-gray-500 rounded-sm p-4 flex flex-col">
            <div className="w-full aspect-square max-w-[188px] mx-auto border border-gray-500 mt-4 flex-shrink-0">
              {/* Image would go here */}
            </div>
            <div className="flex flex-col text-center mt-4 flex-grow justify-between">
              <div>
                <h4 className="text-lg md:text-[22px] font-bold">Short & bold bottle</h4>
                <p className="text-sm md:text-[14px] mt-2 font-light">Classic wide-base bottle with a grounded feel.</p>
              </div>
              <h5 className="text-lg md:text-[22px] mt-4 font-bold">$16.00</h5>
            </div>
        </div>

        {/* Bottle 2 */}
        <div className="max-w-[273px] mx-auto w-full h-auto min-h-[396px] border border-gray-500 rounded-sm p-4 flex flex-col">
            <div className="w-full aspect-square max-w-[188px] mx-auto border border-gray-500 mt-4 flex-shrink-0">
              {/* Image would go here */}
            </div>
            <div className="flex flex-col text-center mt-4 flex-grow justify-between">
              <div>
                <h4 className="text-lg md:text-[22px] font-bold">The cylinder bottle</h4>
                <p className="text-sm md:text-[14px] mt-2 font-light">Sleek and modern with a balanced silhouette.</p>
              </div>
              <h5 className="text-lg md:text-[22px] mt-4 font-bold">$24.00</h5>
            </div>
        </div>

        {/* Bottle 3 */}
        <div className="max-w-[273px] mx-auto w-full h-auto min-h-[396px] border border-gray-500 rounded-sm p-4 flex flex-col">
            <div className="w-full aspect-square max-w-[188px] mx-auto border border-gray-500 mt-4 flex-shrink-0">
              {/* Image would go here */}
            </div>
            <div className="flex flex-col text-center mt-4 flex-grow justify-between">
              <div>
                <h4 className="text-lg md:text-[22px] font-bold">Round cut bottle</h4>
                <p className="text-sm md:text-[14px] mt-2 font-light">Unique and eye-catching spherical design.</p>
              </div>
              <h5 className="text-lg md:text-[22px] mt-4 font-bold">$28.00</h5>
            </div>
        </div>

        {/* Bottle 4 */}
        <div className="max-w-[273px] mx-auto w-full h-auto min-h-[396px] border border-gray-500 rounded-sm p-4 flex flex-col">
            <div className="w-full aspect-square max-w-[188px] mx-auto border border-gray-500 mt-4 flex-shrink-0">
              {/* Image would go here */}
            </div>
            <div className="flex flex-col text-center mt-4 flex-grow justify-between">
              <div>
                <h4 className="text-lg md:text-[22px] font-bold">Tall & slim bottle</h4>
                <p className="text-sm md:text-[14px] mt-2 font-light">Sophisticated with a minimal, vertical look.</p>
              </div>
              <h5 className="text-lg md:text-[22px] mt-4 font-bold">$32.00</h5>
            </div>
        </div>
      </div>
      
      {/* Button */}
      <div className="flex justify-center mt-8 md:mt-[62px]">
        <button className="mt-4 md:mt-8 bg-indigo-600 hover:bg-indigo-700 text-white w-full max-w-[300px] py-3 md:py-4 rounded-full text-sm font-medium transition flex items-center gap-2 md:gap-3 justify-center">
          NEXT <svg width="20" height="15" viewBox="0 0 28 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-4 md:w-7 md:h-4">
            <path d="M27.8149 6.58599L21.4515 0.222445C21.2229 -0.0444798 20.8211 -0.0755963 20.5542 0.153048C20.2873 0.381638 20.2562 0.783365 20.4848 1.05029C20.5061 1.07517 20.5293 1.09841 20.5542 1.11969L25.8295 6.40142H0.636333C0.284917 6.40142 0 6.68634 0 7.03781C0 7.38928 0.284917 7.67414 0.636333 7.67414H25.8295L20.5542 12.9495C20.2873 13.1781 20.2562 13.5798 20.4848 13.8467C20.7135 14.1136 21.1151 14.1448 21.3821 13.9161C21.4069 13.8948 21.4302 13.8716 21.4515 13.8467L27.815 7.48318C28.0617 7.23506 28.0617 6.83421 27.8149 6.58599Z" fill="white"/>
          </svg>
        </button>
      </div>
    </section>
  );
}