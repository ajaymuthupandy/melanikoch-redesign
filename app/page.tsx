import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ReikiCourses from "@/components/ReikiCourses";
import Offerings from "@/components/Offerings";
import Journey from "@/components/Journey";
import About from "@/components/About";
import Footer from "@/components/Footer";
import { email, siteUrl, social } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Melani Koch",
  url: siteUrl,
  image: `${siteUrl}/og.jpg`,
  email,
  jobTitle: "Reiki Master & Feminine Energy Coach",
  knowsLanguage: ["de", "en"],
  sameAs: social.filter((s) => s.icon !== "email").map((s) => s.href),
};

export default function Home() {
  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main id="main">
        <Hero />
        <ReikiCourses />
        <Offerings />
        <Journey />
        <About />
      </main>
      <Footer />
    </>
  );
}
