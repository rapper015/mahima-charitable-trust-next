export const dynamic = 'force-dynamic';

import AboutSection from "@/components/AboutSection";
import Gallery from "@/components/Gallery";
import HeroSection from "@/components/HeroSection";
import TodaysMessage from "@/components/TodaysMessage";
import YouTubeVideos from "@/components/YouTubeVideos";
import { getWeeklyMessage } from "@/lib/getWeeklyMessage";

export default async function Home() {

const message = await getWeeklyMessage();

  return (
    <main>
      <HeroSection />
      {/* <Banner/> */}
      {/* <TodaysMessage message={message}/> */}
      <AboutSection/>
      {/* <YouTubeVideos/> */}
      {/* <Gallery/> */}
    </main>
  );
}
