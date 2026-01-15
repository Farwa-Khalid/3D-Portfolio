import Hero from "./sections/Hero";
import ShowcaseSection from "./sections/ShowcaseSection";
import Navbar from "./components/Navbar.jsx";
import FeatureCards from "./sections/FeatureCards.jsx";
import CertificatesSection from "./sections/CertificatesSection.jsx";
import ProjectsSection from "./sections/ProjectsSection.jsx";
import TechStack from "./sections/TechStack.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./sections/Footer.jsx";

const App = () => {
  return (
   <>
   <Navbar />
   <Hero />
   <ShowcaseSection />
   <FeatureCards />
   <ProjectsSection />
   <CertificatesSection />
   <TechStack />
   <Contact />
   <Footer />
   </>
   )};
  


export default App;
