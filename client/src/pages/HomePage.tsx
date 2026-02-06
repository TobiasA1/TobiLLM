import AboutUs from "@/components/mvpblocks/about-us-1";
import ContactUs from "@/components/mvpblocks/contact";
import Feature1 from "@/components/mvpblocks/feature-1";
import FooterGlow from "@/components/mvpblocks/footer-glow";
import Header from "@/components/mvpblocks/header";
import MinimalHero from "@/components/mvpblocks/minimal-hero";
import { useRef, type RefObject } from "react";

const HomePage = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const meetRef = useRef<HTMLDivElement>(null);

  // const [active, setActive] = useState<"hero" | "features" | "about" | "contact"| "meet" | null>();
  const scrollTo = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div>
      <Header
        home={() => scrollTo(heroRef as RefObject<HTMLDivElement>)}
        features={() => scrollTo(featuresRef as RefObject<HTMLDivElement>)}
        about={() => scrollTo(aboutRef as RefObject<HTMLDivElement>)}
        contact={() => scrollTo(contactRef as RefObject<HTMLDivElement>)}
        meet={() => scrollTo(meetRef as RefObject<HTMLDivElement>)}
      />

      <div ref={heroRef}>
        <MinimalHero />
      </div>

      <div ref={featuresRef}>
        <Feature1 />
      </div>

      <div ref={aboutRef}>
        <AboutUs />
      </div>

      <div ref={contactRef}>
        <ContactUs />
      </div>

      <div ref={meetRef}>
        <FooterGlow />
      </div>
    </div>
  );
};

export default HomePage;
