import Sidebar from "./components/Sidebar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Services from "./components/Services";
import Projects from "./components/Projects";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Experience from "./components/Experience";
import Navbar from "./components/Navbar";
import Skills from "./components/Skills";
import Extras from "./components/Extras";
import Preloader from "./components/Preloader";
import GithubStats from "./components/GithubStats";
import Faq from "./components/Faq";
import { Education, Certificates, Blog } from "./components/Showcase";
export default function App() {
  return (
    <div className="bg-[#02111f] text-white min-h-screen">
      <a href="#home" className="skip-link">Skip to content</a>

      

      <main className="lg:ml-[360px]">
        <Preloader />
        <Extras />
        <Navbar />
<Sidebar />
  <Hero />
 <Stats />
<About />
<Skills />
<Experience />
<Education />
<Certificates />
<Services />
<Projects />
<GithubStats />
<Blog />
<Testimonials />
<Faq />
<Contact />
<Footer />

      </main>

    </div>
  );
}