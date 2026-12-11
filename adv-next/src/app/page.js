import HomeSection from "./components/home";
import AboutSection from "./components/about";
import ProjectSection from "./components/project";
import ContactSection from "./components/contact";
import NavbarSection from "./components/navbar";
import FooterSection from "./components/footer";
import LandingSection from "./components/landing";






export default function Home() {
  return (
    <div>

      <LandingSection />
      <NavbarSection />
      <HomeSection />
      <AboutSection />
      <ProjectSection />
      <ContactSection />
      <FooterSection />

    </div>
  
  );
}
