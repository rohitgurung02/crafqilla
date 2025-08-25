export default function HeroSection() {
  return (
   <section className="text-center py-20 px-4 flex flex-col items-center justify-center">
  <h1 className="text-4xl md:text-8xl font-bold leading-tight max-w-3xl">
    We love printing photos on <span className="text-indigo-600">tequila.</span>
  </h1>
  <p className="mt-4 text-base text-gray-600 max-w-xl mx-auto">
    Premium tequila and your moments, shipped anywhere.
  </p>
  <button className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white w-75 py-4 rounded-full text-sm font-medium transition flex items-center gap-3 justify-center">
    CREATE MY BOTTLE <svg width="28" height="15" viewBox="0 0 28 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M27.8149 6.58599L21.4515 0.222445C21.2229 -0.0444798 20.8211 -0.0755963 20.5542 0.153048C20.2873 0.381638 20.2562 0.783365 20.4848 1.05029C20.5061 1.07517 20.5293 1.09841 20.5542 1.11969L25.8295 6.40142H0.636333C0.284917 6.40142 0 6.68634 0 7.03781C0 7.38928 0.284917 7.67414 0.636333 7.67414H25.8295L20.5542 12.9495C20.2873 13.1781 20.2562 13.5798 20.4848 13.8467C20.7135 14.1136 21.1151 14.1448 21.3821 13.9161C21.4069 13.8948 21.4302 13.8716 21.4515 13.8467L27.815 7.48318C28.0617 7.23506 28.0617 6.83421 27.8149 6.58599Z" fill="white"/>
</svg>
  </button>
</section>

  );
}