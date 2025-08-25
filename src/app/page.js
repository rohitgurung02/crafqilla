import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ImageCarousel from "./components/ImageCarousel";
import HowItWorks from "./components/HowItWorks";
import OccasionsSection from "./components/OccasionsSection";
import SingleBottleSection from "./components/SingleBottleSection";
import CustomerMasterpieces from "./components/CustomerMasterpieces";
import CustomerReviews from "./components/CustomerReviews";
import TequilaFacts from "./components/TequilaFacts";
import NewsletterSignup from "./components/NewsletterSignup";
import Footer from "./components/Footer";
import ChooseYourBottle from "./components/ChooseYourBottle";


export default function App() {
  return (
    <div className="font-sans text-gray-800">
      <Header />
      <HeroSection />
      <ImageCarousel />
      <HowItWorks />
      <OccasionsSection />
      <SingleBottleSection />
      <CustomerMasterpieces />
      <CustomerReviews />
      <TequilaFacts />
      {/* <NewsletterSignup /> */}
      <ChooseYourBottle />
      <Footer />
    </div>
  );
}
