import HomeSection from "./components/home";
import AboutSection from "./components/about";
import ProjectSection from "./components/project";
import ContactSection from "./components/contact";
import NavbarSection from "./components/navbar";



export default function Home() {
  return (
    <div>

      <NavbarSection />
      <HomeSection />
      <AboutSection />
      <ProjectSection />
      <ContactSection />
      
    </div>
  
  );
}
