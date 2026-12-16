
import Navbar from "../../components/navigation/navbar";

import HomeHero from "../../components/home/HomeHero";
import FeaturedBooks from "../../components/home/FeaturedBooks";
import Collections from "../../components/home/Collections";
import VillageIntro from "../../components/home/VillageIntro";
import CharactersPreview from "../../components/home/CharactersPreview";
import CreativeStudioIntro from "../../components/home/CreativeStudioIntro";
import FreebiesPreview from "../../components/home/FreebiesPreview";
import AboutSection from "../../components/home/AboutSection";

import Footer from "../../components/common/Footer";

function Home() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <HomeHero />
        <FeaturedBooks />
        <Collections />
        <VillageIntro />
        <CharactersPreview />
        <CreativeStudioIntro />
        <FreebiesPreview />
        <AboutSection />
      </main>

      <Footer />
    </div>
  );
}

export default Home;
