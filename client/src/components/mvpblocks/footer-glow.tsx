import { BsInstagram } from "react-icons/bs"; 
import { BsWhatsapp } from "react-icons/bs"; 
import { BsFacebook } from "react-icons/bs"; 
import LogoHead from "@/assets/logoHead";
import { BsGithub } from "react-icons/bs";
import { FaLinkedin, FaTwitterSquare } from "react-icons/fa";

export default function FooterGlow() {
  return (
    <footer className="relative z-10 mt-4 w-full overflow-hidden pt-4 pb-2 rounded-t-4xl">
      <div className="absolute -top-32 h-72 w-72 rounded-full bg-primary/50 blur-3xl roll1"></div>
      <div className="absolute -bottom-32 h-80 w-80 rounded-full bg-primary/50 blur-3xl roll2"></div>

      <div className=" mx-auto flex max-w-6xl flex-col items-center gap-8 rounded-2xl py-3">
        {/* LOGO AND DESCRIPTION */}
        <div className="flex flex-col items-center l">
          <a href="/" className="mb-4 flex items-center gap-2">
            <span className="flex  items-center justify-center brightness-125 rounded-full bg-gradient-to-br from-primary/95 to-primary/70 p-1 text-2xl font-extrabold text-white shadow-md">
              <LogoHead className="size-9" />
            </span>
            <span className="bg-gradient-to-br from-primary/60 to-primary brightness-125 bg-clip-text font-semibold tracking-tight text-transparent text-2xl">
              TobiLLM
            </span>
          </a>
          <p className="text-foreground mb-5 max-w-xs text-center text-xl">
            TobiLLM is a chatbot built on top of google Gemini,HugginFace models
            and a few more to make your life easier
          </p>
          <hr className="bg-foreground/30 mx-auto h-px w-full" />
          <div className="mt-5 flex gap-6 text-primary brightness-125">
            {/* TWITTER CONTACT */}
            <a
              href="#"
              aria-label="Twitter"
              className="hover:text-primary/70 hover:-translate-y-2 hover hover:scale-110 transition-all duration-300"
            >
              <FaTwitterSquare size={24} />
            </a>
            {/* GITHUB CONTACT */}
            <a
              href="#"
              aria-label="GitHub"
              className="hover:text-primary/70 hover:-translate-y-2 hover hover:scale-110 transition-all duration-300"
            >
              <BsGithub size={24} />
            </a>
            {/* LINKEDIN CONTACT */}
            <a
              href="#"
              aria-label="LinkedIn"
              className="hover:text-primary/70 hover:-translate-y-2 hover hover:scale-110 transition-all duration-300"
            >
              <FaLinkedin size={24} />
            </a>
            {/* FACEBOOK CONTACT */}
            <a
              href="#"
              aria-label="LinkedIn"
              className="hover:text-primary/70 hover:-translate-y-2 hover hover:scale-110 transition-all duration-300"
            >
              <BsFacebook size={24} />
            </a>
            {/* WHATSAPP CONTACT */}
            <a
              href="#"
              aria-label="LinkedIn"
              className="hover:text-primary/70 hover:-translate-y-2 hover hover:scale-110 transition-all duration-300"
            >
              <BsWhatsapp size={24} />
            </a>
            {/* INSTAGRAM CONTACT */}
            <a
              href="#"
              aria-label="LinkedIn"
              className="hover:text-primary/70 hover:-translate-y-2 hover hover:scale-110 transition-all duration-300"
            >
              <BsInstagram size={24} />
            </a>
          </div>
        </div>
      </div>
      <div className="text-foreground relative z-10 mt-10 text-center">
        <div className="animate-accordion-down transition-all duration-300">
          Built with ❤️ and Hard work by Tobias
        </div>
        <br />
        <span className=" text-xs">
          &copy; 2025 TobiLLM. All rights reserved.
        </span>
      </div>
    </footer>
  );
}